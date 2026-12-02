package com.moneymeter.app;

import android.app.Activity;
import android.content.Intent;
import androidx.activity.result.ActivityResult;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.IntentSenderRequest;
import androidx.activity.result.contract.ActivityResultContracts;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.auth.api.identity.AuthorizationRequest;
import com.google.android.gms.auth.api.identity.AuthorizationResult;
import com.google.android.gms.auth.api.identity.Identity;
import com.google.android.gms.common.api.Scope;
import java.util.Collections;

@CapacitorPlugin(name = "GoogleDriveAuth")
public class GoogleDriveAuthPlugin extends Plugin {
    private static final String DRIVE_FILE_SCOPE = "https://www.googleapis.com/auth/drive.file";
    private ActivityResultLauncher<IntentSenderRequest> authorizationLauncher;
    private String pendingCallbackId;

    @Override
    public void load() {
        authorizationLauncher = bridge.registerForActivityResult(
            new ActivityResultContracts.StartIntentSenderForResult(),
            this::onAuthorizationResult
        );
    }

    @PluginMethod
    public void authorize(PluginCall call) {
        AuthorizationRequest request = AuthorizationRequest.builder()
            .setRequestedScopes(Collections.singletonList(new Scope(DRIVE_FILE_SCOPE)))
            .build();

        Identity.getAuthorizationClient(getContext()).authorize(request)
            .addOnSuccessListener(result -> handleAuthorization(call, result))
            .addOnFailureListener(error -> call.reject("Google Drive authorization failed: " + error.getLocalizedMessage(), error));
    }

    private void handleAuthorization(PluginCall call, AuthorizationResult result) {
        if (result.hasResolution()) {
            pendingCallbackId = call.getCallbackId();
            bridge.saveCall(call);
            IntentSenderRequest request = new IntentSenderRequest.Builder(result.getPendingIntent()).build();
            authorizationLauncher.launch(request);
            return;
        }
        resolveToken(call, result);
    }

    private void onAuthorizationResult(ActivityResult activityResult) {
        String callbackId = pendingCallbackId;
        pendingCallbackId = null;
        PluginCall call = callbackId == null ? null : bridge.getSavedCall(callbackId);
        if (call == null) return;

        if (activityResult.getResultCode() != Activity.RESULT_OK || activityResult.getData() == null) {
            call.reject("Google Drive access was cancelled.");
            return;
        }

        try {
            AuthorizationResult result = Identity.getAuthorizationClient(getContext())
                .getAuthorizationResultFromIntent(activityResult.getData());
            resolveToken(call, result);
        } catch (Exception error) {
            call.reject("Could not complete Google Drive authorization: " + error.getLocalizedMessage(), error);
        }
    }

    private void resolveToken(PluginCall call, AuthorizationResult result) {
        String accessToken = result.getAccessToken();
        if (accessToken == null || accessToken.isEmpty()) {
            call.reject("Google did not return Drive access. Please try again.");
            return;
        }
        JSObject response = new JSObject();
        response.put("accessToken", accessToken);
        call.resolve(response);
    }
}
