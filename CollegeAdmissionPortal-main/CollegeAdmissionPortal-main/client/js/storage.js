const STORAGE_KEY = "sjcetAdmissionForm";

function getFormData() {

    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};

}

function saveField(id, value) {

    const data = getFormData();

    data[id] = value;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

}

function getField(id) {

    const data = getFormData();

    return data[id] || "";

}