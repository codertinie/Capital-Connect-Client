import firebase from 'firebase'

const firebaseApp = firebase.initializeApp({
    apiKey: "AIzaSyAn9OLi-1--8nRSoT0aRXoQjU6v7JqnkC4",
    authDomain: "chat-24948.firebaseapp.com",
    projectId: "chat-24948",
    storageBucket: "chat-24948.appspot.com",
    messagingSenderId: "305852008071",
    appId: "1:305852008071:web:cb1b98e9cf8caacf91da22",
    measurementId: "G-1KM5GZ0VML"
})

const db = firebaseApp.firestore()

const auth = firebase.auth()

export { db, auth }