import { ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import Config from 'react-native-config';
export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <WebView
        source={{ uri: Config.MOBILE_URL }}
        startInLoadingState
        renderLoading={() => <ActivityIndicator style={{ marginTop: 16 }} />}
        sharedCookiesEnabled
        thirdPartyCookiesEnabled
        javaScriptEnabled
        domStorageEnabled
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
         cacheMode="LOAD_DEFAULT" 
      />
    </SafeAreaView>
  );
}
