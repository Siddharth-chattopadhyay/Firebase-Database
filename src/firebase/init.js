// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { update, remove, get, onValue, ref, getDatabase } from "firebase/database";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAmY_c1WOM1xlnxU6J74O_s4AItuf7ZhOs",
  authDomain: "employee-sidd.firebaseapp.com",
  databaseURL: "https://employee-sidd-default-rtdb.firebaseio.com",
  projectId: "employee-sidd",
  storageBucket: "employee-sidd.firebasestorage.app",
  messagingSenderId: "798711098298",
  appId: "1:798711098298:web:60e4e0c892d1ba9b924b83",
  measurementId: "G-C8GVGGSERS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export default db;

export class InitializeFirebaseControl {
  constructor(db, name) {
    this.db = db;
    this.name = name;
  }
  async getProperty(id) {
    return (await get(ref(this.db, `${this.name}/${id}`))).val();
  }

  async setProperty(id, data) {
    update(ref(this.db, `${this.name}/${id}`), data);
  }

  async removeProperty(id) {
    await remove(ref(this.db, `${this.name}/${id}`));
  }

  async onPropertyChange(id, callback) {
    onValue(ref(this.db, `${this.name}/${id}`), (snapshot) => {
      callback(snapshot.val());
    });
  }

  async onChange(callback) {
    onValue(ref(this.db, this.name), snapshot => {
      callback(snapshot.val());
    });
  }

  async getPropertyIds() {
    const obj = (await get(ref(this.db, this.name))).val() ?? {};
    return Object.keys(obj);
  }

  async getIdProperties() {
    return (await get(ref(this.db, this.name))).val() ?? {};
    
  }
};