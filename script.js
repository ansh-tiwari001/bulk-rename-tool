const fileInput = document.getElementById("fileInput");
const patternInput = document.getElementById("pattern");
const preview = document.getElementById("preview");

let files = [];

fileInput.addEventListener("change", () => {
files = Array.from(fileInput.files);
});

document.getElementById("previewBtn").onclick = () => {

const pattern = patternInput.value;
preview.innerHTML = "";

files.forEach((file, index) => {

const ext = file.name.split(".").pop();
const newName = `${pattern}_${index+1}.${ext}`;

const div = document.createElement("div");
div.textContent = file.name + " → " + newName;

preview.appendChild(div);

});

};

document.getElementById("downloadBtn").onclick = async () => {

const zip = new JSZip();
const pattern = patternInput.value;

for(let i=0;i<files.length;i++){

const file = files[i];
const ext = file.name.split(".").pop();
const newName = `${pattern}_${i+1}.${ext}`;

const data = await file.arrayBuffer();

zip.file(newName, data);

}

zip.generateAsync({type:"blob"}).then(content => {

const a = document.createElement("a");
a.href = URL.createObjectURL(content);
a.download = "renamed_files.zip";
a.click();

});

};