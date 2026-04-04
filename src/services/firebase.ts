import database from "@react-native-firebase/database";

// Bus entry save karo
export const saveBusEntry = async (entry: any) => {
  try {
    await database().ref(`/busEntries/${entry.id}`).set(entry);
  } catch (e) {
    console.log("Save error:", e);
  }
};

// Real-time entries listen karo
export const listenBusEntries = (callback: (entries: any[]) => void) => {
  database()
    .ref("/busEntries")
    .on("value", (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const entries = Object.values(data).sort(
          (a: any, b: any) => b.id - a.id,
        );
        callback(entries);
      } else {
        callback([]);
      }
    });
};

// Listener band karo
export const stopListening = () => {
  database().ref("/busEntries").off();
};
