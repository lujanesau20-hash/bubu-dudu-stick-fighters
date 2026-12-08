package com.lujan.bubududu;

import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

/*
 * App de Bubu y Dudu (Capacitor). Los archivos del juego van dentro de la app.
 * Aquí se hace lo que el juego (HTML) no puede hacer solo:
 *  - Modo inmersivo: sin barra de estado ni barra de navegación (se ven un momento
 *    si deslizas desde el borde y se vuelven a esconder).
 *  - La pantalla no se apaga mientras la app está abierta.
 *  - Zona de la cámara / muesca: el juego se dibuja al lado, nunca debajo de ella.
 *  - Botón "atrás": se lo pasa al juego (window.botonAtrasApp en js/app/android.js):
 *    jugando abre la pausa; en el menú principal la app se minimiza (no se cierra de golpe).
 * La orientación horizontal está en AndroidManifest.xml (sensorLandscape).
 */
public class MainActivity extends BridgeActivity {

    private static final int COLOR_FONDO = 0xFF1A1A2E; // mismo fondo oscuro del juego

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        // Pantalla siempre encendida mientras se juega
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        // Dibujar también en la zona de la muesca (y luego dejar margen ahí, ver abajo)
        if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }

        View decor = getWindow().getDecorView();
        decor.setBackgroundColor(COLOR_FONDO);

        // Margen solo donde está la cámara/muesca (las barras del sistema están escondidas)
        ViewCompat.setOnApplyWindowInsetsListener(decor, (v, insets) -> {
            Insets muesca = insets.getInsets(WindowInsetsCompat.Type.displayCutout());
            v.setPadding(muesca.left, muesca.top, muesca.right, muesca.bottom);
            return new WindowInsetsCompat.Builder(insets)
                .setInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout(), Insets.of(0, 0, 0, 0))
                .build();
        });

        esconderBarras();

        // Botón "atrás": primero se le pregunta al juego
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView web = getBridge() != null ? getBridge().getWebView() : null;
                if (web == null) { moveTaskToBack(true); return; }
                web.evaluateJavascript(
                    "(function(){try{return window.botonAtrasApp?window.botonAtrasApp():'salir';}catch(e){return 'ok';}})()",
                    (resultado) -> {
                        // En el menú principal: minimizar la app (se puede volver desde "recientes")
                        if (resultado != null && resultado.contains("salir")) moveTaskToBack(true);
                    }
                );
            }
        });
    }

    private void esconderBarras() {
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsetsCompat.Type.systemBars());
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) esconderBarras(); // al volver a la app, otra vez sin barras
    }

    @Override
    public void onResume() {
        super.onResume();
        esconderBarras();
    }
}
