import { useState } from "react";
import { useAudioRecorder, AudioModule, RecordingPresets, setAudioModeAsync } from "expo-audio";
import * as FileSystem from "expo-file-system/legacy";
import { isExpoGo } from "@/constants/expoGo";

// Default placeholders so Expo Go doesn't crash when native speech module is missing
let ExpoSpeechRecognitionModule: any = null;
let useSpeechRecognitionEvent: any = () => { };

if (!isExpoGo) {
    const speech = require("expo-speech-recognition");
    ExpoSpeechRecognitionModule = speech.ExpoSpeechRecognitionModule;
    useSpeechRecognitionEvent = speech.useSpeechRecognitionEvent;
}

const GROQ_API_KEY = process.env.EXPO_PUBLIC_GROQ_API_KEY;
const GROQ_URL = "https://api.groq.com/openai/v1/audio/translations";

export const useSpeech = () => {
    const [recognizing, setRecognizing] = useState(false);      // mic is recording
    const [transcribing, setTranscribing] = useState(false);    // groq converting audio
    const [transcript, setTranscript] = useState("");           // final text output
    const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);          // Initializes the expo-audio recorder with high-quality .m4a preset

    useSpeechRecognitionEvent("start", () => setRecognizing(true));
    useSpeechRecognitionEvent("end", () => setRecognizing(false));
    useSpeechRecognitionEvent("result", (event: any) => {
        setTranscript(event.results[0]?.transcript || "");
    });
    useSpeechRecognitionEvent("error", (event: any) => {
        setRecognizing(false);
        console.log("error code:", event.error, "error message:", event.message);
    });


    const transcribeAudioFile = async(uri: string) => {
        if(!uri) {
            console.warn("No URI provided");
            return;
        }
        setTranscribing(true);
        try{
            // Detect file extension to match mimeType
            const ext = uri.split(".").pop()?.toLowerCase() || "m4a";       //breaks the file path into an array at every dot.grabs the last item (the file extension, e.g., m4a or caf).Safely converts it to lowercase without crashing if .pop() is empty.
            const mimeType = ext === "caf" ? "audio/x-caf" : ext === "mp4" ? "audio/mp4" : "audio/m4a";

             // upload file to groq api
            const uploadResult = await FileSystem.uploadAsync(GROQ_URL,uri,
                {
                    httpMethod: "POST",
                    uploadType: FileSystem.FileSystemUploadType.MULTIPART,
                    fieldName: "file",
                    mimeType,
                    headers: { Authorization: `Bearer ${GROQ_API_KEY}`},      //allow to inject variables directly inside ${...}.
                    parameters: { model: "whisper-large-v3"},
                }
            );

             // json parse response save transcribed text
            const data = JSON.parse(uploadResult.body);
            if(data?.text) {
                setTranscript(data.text.trim());
            } else {
                console.warn("Speech API response missing text:", data);
            }
        } catch (err) {
            console.error("Speech conversion error:", err);
        } finally {
            setTranscribing(false);
        }
    };


    const handleStart = async () => {
        if (isExpoGo) {
            try {
                // request mic permission
                const status = await AudioModule.requestRecordingPermissionsAsync();
                if (!status.granted) {
                    console.error("Microphone permission not granted");
                    return;
                }

                // configure phone audio mode to allow microphone recording
                await setAudioModeAsync({
                    allowsRecording: true,
                    playsInSilentMode: true,
                });

                // clear old transcript, prepare files, start rec
                setTranscript("");
                await audioRecorder.prepareToRecordAsync();
                audioRecorder.record();
                setRecognizing(true);
            } catch (err) {
                console.error("Failed to start recording:", err);
                setRecognizing(false);
            }
            return;
        }

        // native build
        const result = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
        if (!result.granted) return;
        if (!ExpoSpeechRecognitionModule.isRecognitionAvailable()) return;

        setTranscript("");
        ExpoSpeechRecognitionModule.start({
            lang: "en-US",
            interimResults: true,
            continuous: false,
        });
    };

    const handleStop = async () => {
        if (isExpoGo) {
            setRecognizing(false);
            setTranscribing(true);     // show loading in ui

            try {
                // stop rec finalise file
                await audioRecorder.stop();
                await setAudioModeAsync({
                    allowsRecording: false,
                    playsInSilentMode: true,
                });

                const uri = audioRecorder.uri;
                if (!uri) return;
                await transcribeAudioFile(uri);
            } catch (err) {
                console.error("Speech conversion error:", err);
            } finally {
                setTranscribing(false);
            }
            return;
        }
        ExpoSpeechRecognitionModule.stop();    // native build (stop)
    };

    return { handleStart, handleStop, recognizing, transcribing, transcript, transcribeAudioFile };
};




// import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from "expo-speech-recognition";
// import { useState } from "react";

// export const useSpeech = () => {
//     const [recognizing, setRecogninizing] = useState(false);
//     const [transcript, setTranscript] = useState('');

//     useSpeechRecognitionEvent("start", () => setRecogninizing(true));
//     useSpeechRecognitionEvent("end", () => setRecogninizing(false));
//     useSpeechRecognitionEvent("result", (event) => { setTranscript(event.results[0]?.transcript) });
//     useSpeechRecognitionEvent("error", (event: any) => {                     //handling error
//         setRecogninizing(false);
//         console.log("error code:", event.error, "error message:", event.message);
//     });

//     const handleStart = async () => {
//         const result = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
//         if (!result.granted) {
//             console.error("Permissions not granted", result);
//             return;
//         }

//         // speech recognition service is available or not
//         if (!ExpoSpeechRecognitionModule.isRecognitionAvailable()) {
//             console.warn("Speech recognition is not available on this device.");
//             return;
//         }

//         setTranscript("");

//         ExpoSpeechRecognitionModule.start({
//             lang: "en-US",
//             interimResults: true,
//             continuous: false,
//             // iosCategory: {
//             //     category: "playAndRecord",
//             //     categoryOptions: ["defaultToSpeaker", "allowBluetooth"],
//             //     mode: "measurement",
//             // },
//         });
//     };

//     const handleStop = () => { ExpoSpeechRecognitionModule.stop() };

//     return { handleStart, handleStop, recognizing, transcript };
// }