package com.moneymeter.app;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import androidx.core.content.ContextCompat;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@CapacitorPlugin(
    name = "FileExport",
    permissions = {
        @Permission(alias = "notifications", strings = { Manifest.permission.POST_NOTIFICATIONS })
    }
)
public class FileExportPlugin extends Plugin {
    private static final String MIME_XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
    private static final String CHANNEL_ID = "moneymeter_exports";
    private final Map<String, PendingExport> pendingExports = new ConcurrentHashMap<>();

    @PluginMethod
    public void saveSpreadsheet(PluginCall call) {
        String requestedName = call.getString("filename");
        String encodedData = call.getString("base64");
        if (requestedName == null || encodedData == null) {
            call.reject("A filename and spreadsheet data are required.");
            return;
        }

        String filename = new File(requestedName).getName().replaceAll("[^A-Za-z0-9._-]", "_");
        if (filename.isEmpty() || !filename.toLowerCase().endsWith(".xlsx")) {
            call.reject("The export filename must end in .xlsx.");
            return;
        }

        try {
            byte[] contents = Base64.decode(encodedData, Base64.DEFAULT);
            Uri fileUri = saveToDownloads(filename, contents);
            String location = Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q
                ? "Downloads/MoneyMeter"
                : "MoneyMeter downloads folder";
            PendingExport export = new PendingExport(filename, location, fileUri);

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
                getPermissionState("notifications") != PermissionState.GRANTED) {
                pendingExports.put(call.getCallbackId(), export);
                requestPermissionForAlias("notifications", call, "notificationPermissionCallback");
                return;
            }

            boolean notificationShown = showDownloadNotification(export);
            resolveExport(call, export, notificationShown);
        } catch (Exception error) {
            call.reject("Could not save the Excel file: " + error.getLocalizedMessage(), error);
        }
    }

    @PermissionCallback
    public void notificationPermissionCallback(PluginCall call) {
        PendingExport export = pendingExports.remove(call.getCallbackId());
        if (export == null) {
            call.reject("The export notification could not be prepared.");
            return;
        }

        try {
            boolean notificationShown = getPermissionState("notifications") == PermissionState.GRANTED &&
                showDownloadNotification(export);
            resolveExport(call, export, notificationShown);
        } catch (Exception error) {
            // The workbook is already saved; notification failure must not report the export itself as failed.
            resolveExport(call, export, false);
        }
    }

    private Uri saveToDownloads(String filename, byte[] contents) throws Exception {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            ContentValues values = new ContentValues();
            values.put(MediaStore.MediaColumns.DISPLAY_NAME, filename);
            values.put(MediaStore.MediaColumns.MIME_TYPE, MIME_XLSX);
            values.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/MoneyMeter");
            values.put(MediaStore.MediaColumns.IS_PENDING, 1);

            Uri uri = getContext().getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
            if (uri == null) throw new IllegalStateException("Android could not create the Downloads file.");
            try (OutputStream output = getContext().getContentResolver().openOutputStream(uri, "w")) {
                if (output == null) throw new IllegalStateException("Android could not open the Downloads file.");
                output.write(contents);
            } catch (Exception error) {
                getContext().getContentResolver().delete(uri, null, null);
                throw error;
            }

            ContentValues ready = new ContentValues();
            ready.put(MediaStore.MediaColumns.IS_PENDING, 0);
            getContext().getContentResolver().update(uri, ready, null, null);
            return uri;
        }

        File base = getContext().getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
        if (base == null) throw new IllegalStateException("Android storage is unavailable.");
        File folder = new File(base, "MoneyMeter");
        if (!folder.exists() && !folder.mkdirs()) throw new IllegalStateException("Could not create the export folder.");
        File file = new File(folder, filename);
        try (FileOutputStream output = new FileOutputStream(file)) {
            output.write(contents);
        }
        return FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", file);
    }

    private boolean showDownloadNotification(PendingExport export) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
            ContextCompat.checkSelfPermission(getContext(), Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            return false;
        }

        NotificationManager manager = (NotificationManager) getContext().getSystemService(getContext().NOTIFICATION_SERVICE);
        if (manager == null) return false;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            manager.createNotificationChannel(new NotificationChannel(CHANNEL_ID, "MoneyMeter exports", NotificationManager.IMPORTANCE_DEFAULT));
        }

        Intent openFile = new Intent(Intent.ACTION_VIEW);
        openFile.setDataAndType(export.uri, MIME_XLSX);
        openFile.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        PendingIntent pendingIntent = PendingIntent.getActivity(
            getContext(),
            (int) (System.currentTimeMillis() & 0x7fffffff),
            openFile,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? new Notification.Builder(getContext(), CHANNEL_ID)
            : new Notification.Builder(getContext());
        builder.setSmallIcon(android.R.drawable.stat_sys_download_done)
            .setContentTitle("Expense export ready")
            .setContentText(export.filename + " saved to " + export.location)
            .setContentIntent(pendingIntent)
            .setAutoCancel(true)
            .setCategory(Notification.CATEGORY_STATUS);
        manager.notify((int) (System.currentTimeMillis() & 0x7fffffff), builder.build());
        return true;
    }

    private void resolveExport(PluginCall call, PendingExport export, boolean notificationShown) {
        JSObject response = new JSObject();
        response.put("filename", export.filename);
        response.put("location", export.location);
        response.put("notificationShown", notificationShown);
        call.resolve(response);
    }

    private static final class PendingExport {
        final String filename;
        final String location;
        final Uri uri;

        PendingExport(String filename, String location, Uri uri) {
            this.filename = filename;
            this.location = location;
            this.uri = uri;
        }
    }
}
