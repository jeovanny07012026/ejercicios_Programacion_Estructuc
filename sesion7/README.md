Ejercicio 1: Calificación Académica UNIVO
En la Universidad de Oriente (UNIVO), las notas finales se registran en una escala
numérica de 0.0 a 10.0. El sistema requiere transformar una nota evaluada en una letra
literal según el siguiente criterio:
• Notas entre 9.0 y 10.0: A (Excelente)
• Notas entre 8.0 y 8.99: B (Muy Bueno)
• Notas entre 7.0 y 7.99: C (Bueno)
• Notas entre 6.0 y 6.99: D (Aprobado)
• Notas menores a 6.0: F (Reprobado)
Diseña un programa que capture la nota ingresada por consola y determine la letra
asignada, validando previamente que la nota esté dentro del rango permitido (0 a 10).

Ejercicio 2: Tarifario de Envíos Nacionales El Salvador
Una empresa de logística con sede en San Miguel procesa despachos a diferentes
departamentos de El Salvador. El costo base por paquete varía de la siguiente forma según
la zona de destino:
• San Miguel, Usulután, Morazán, La Unión (Zona Oriental): $3.50
• San Salvador, La Libertad, Cuscatlán, La Paz, San Vicente, Cabañas,
Chalatenango (Zona Central): $5.00
• Santa Ana, Sonsonate, Ahuachapán (Zona Occidental): $6.25
Construye un programa interactivo que solicite el departamento de destino y devuelva la
tarifa exacta aplicando la estructura switch. Si el departamento ingresado no existe en el
país, debe mostrar un mensaje de error explícito.

Ejercicio 3: Evaluación de Índice de Masa Corporal - Salud Laboral
El área de salud ocupacional de una empresa requiere evaluar el IMC de sus empleados a
partir de su peso (kg) y estatura (m). Tras calcular 𝐼𝑀𝐶 = 𝑝𝑒𝑠𝑜
𝑒𝑠𝑡𝑎𝑡𝑢𝑟𝑎2, el programa debe
retornar la categoría correspondiente:
• Bajo peso: IMC < 18.5
• Peso normal: 18.5 ≤ IMC < 25.0
• Sobrepeso: 25.0 ≤ IMC < 30.0
• Obesidad: IMC ≥ 30.0
Escribe la lógica necesaria para capturar los datos y clasificar al empleado.

Ejercicio 4: Nombre del Día de la Semana Académico
El portal académico requiere convertir el número de día digitado por el docente (del 1 al 7)
al nombre formal del día laboral o fin de semana:

1. Lunes
2. Martes
3. Miércoles
4. Jueves
5. Viernes
6. Sábado
7. Domingo
   Utiliza la estructura switch para retornar el día correspondiente. Si se ingresa un número
   fuera del rango 1-7, debe mostrar la etiqueta "Día inválido".

Ejercicio 5: Esquema de Descuentos en Súper Local
Un comercio local aplica descuentos especiales sobre el total de la compra según la
membresía del cliente:
• Cliente Regular: Sin descuento (0%)
• Cliente VIP: 10% de descuento
• Cliente Empleado: 15% de descuento
• Cliente Mayorista: 20% de descuento
Diseña el código en TypeScript que evalúe el tipo de cliente registrado e imprima el monto
final a pagar.

Ejercicio 6: Refactorización de Lógica de Cobro
Un desarrollador junior dejó el siguiente código con múltiples evaluaciones de else if
encadenadas para categorizar la prioridad de atención en una ventanilla de pago:
Analiza el fragmento y reestructúralo utilizando la sintaxis switch aprovechando la
agrupación de casos para reducir la redundancia de código.
Ejercicio 7: Verificación de Año Bisiesto Financiero
Para ajustar el cálculo de intereses en un sistema bancario local, se requiere determinar si
un año ingresado por el usuario es bisiesto. La regla establece que un año es bisiesto si es
divisible entre 4, excepto si es divisible entre 100, a menos que también sea divisible entre 400.
Crea un programa que evalúe el año combinando operadores lógicos (&&, ||) dentro de una
estructura if.
