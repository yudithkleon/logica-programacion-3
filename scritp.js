console.log("ingrese");
function factorial(n) {
  n = Number(n);
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Introduce un entero no negativo.");
  }
  let res = 1n;
  for (let i = 2n; i <= BigInt(n); i++) res *= i;
  return res;
}

document.getElementById("calc").addEventListener("click", () => {
  const num = document.getElementById("num").value;
  const out = document.getElementById("out");
  //   try {
  //     const f = factorial(num);
  //     out.textContent = `${num}! = ${f.toString()}`;
  //   } catch (err) {
  //     out.textContent = 'Error: ' + err.message;
  //   }
  try {
    const f = factorial(num);

    // SweetAlert2 — resultado centrado, moderno
    Swal.fire({
      title: "Resultado",
      html: `<strong>${num}!</strong> = <strong>${f.toString()}</strong>`,
      icon: "success",
      confirmButtonText: "Aceptar",
      confirmButtonColor: "#e913ccff",
      background: "#f7f9fc",
      color: "#333",
    });

    document.getElementById("out").textContent = `${num}! = ${f.toString()}`;
    num.value = " ";
  } catch (err) {
    // SweetAlert2 — error bonito
    Swal.fire({
      title: "Error",
      text: err.message,
      icon: "error",
      confirmButtonText: "Corregir",
      confirmButtonColor: "#d33",
      background: "#fff0f0",
      color: "#900",
    });
    num.value = " ";
    document.getElementById("out").textContent = "Error: " + err.message;
  }
});
