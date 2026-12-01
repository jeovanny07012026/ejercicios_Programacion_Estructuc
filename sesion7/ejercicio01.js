import PromptSync from "prompt-sync";
const prompt = PromptSync();
let Cnota_Ingresada = Number(prompt("Ingrese la nota del alumno: "));
if (Cnota_Ingresada < 6) {
    console.log("F (Reprobado)");
}
else if (Cnota_Ingresada >= 6 && Cnota_Ingresada < 7) {
    console.log("D (Aprobado)");
}
else if (Cnota_Ingresada >= 7 && Cnota_Ingresada < 8) {
    console.log("C (Bueno)");
}
else if (Cnota_Ingresada >= 8 && Cnota_Ingresada < 9) {
    console.log("B (Muy Bueno)");
}
else if (Cnota_Ingresada >= 9 && Cnota_Ingresada < 11) {
    console.log("A (Excelente)");
}
