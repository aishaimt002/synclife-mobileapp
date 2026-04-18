import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import * as AuthSession from "expo-auth-session";
import { useEffect } from "react";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { auth } from "../src/config/firebase";

WebBrowser.maybeCompleteAuthSession();

export const useGoogleAuth = () => {
  const redirectUri = AuthSession.makeRedirectUri({
    useProxy: true,
  });
  console.log(AuthSession.makeRedirectUri({ useProxy: true }));

  const [request, response, promptAsync] = Google.useAuthRequest({
    expoClientId:
      "440721057220-30k6hrchb19cp7shv3k1teuno2lctg1q.apps.googleusercontent.com",
    iosClientId:
      "440721057220-isoabq81fmc2sp4n78sta4kkhkm8hp9e.apps.googleusercontent.com",
       scopes: ["profile", "email"],
       redirectUri: redirectUri,
    webClientId:
      "440721057220-30k6hrchb19cp7shv3k1teuno2lctg1q.apps.googleusercontent.com",
    useProxy: true,
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { idToken } = response.authentication;
      if (!idToken) {
      console.log("No ID token received");
      return;
    }

      const credential = GoogleAuthProvider.credential(idToken);

      signInWithCredential(auth, credential)
        .then((user) => {
          console.log("Logged in:", user.user.email);
        })
        .catch((err) => {
          console.log("Error:", err);
        });
    }
  }, [response]);

  return { promptAsync };
};