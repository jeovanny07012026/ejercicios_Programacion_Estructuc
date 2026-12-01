Ejercicio 1: Total de pupusas solicitadas
Una pupusería de San Miguel registra la cantidad de pupusas de maíz y de arroz solicitadas
por un cliente. Los valores se capturan mediante prompt().
El sistema presenta un problema: si el cliente solicita 10 pupusas de maíz y 5 de arroz,
muestra 105 en lugar de 15.
Desarrolle un programa que:
• Solicite las dos cantidades.
• Convierta cada entrada a un número entero.
• Calcule el total de pupusas.
• Muestre un mensaje con el total solicitado.
Antes de programar, explique mediante un comentario por qué se producía el resultado 105.
Ejercicio 2: Promedio de calificaciones
El sistema académico de una universidad necesita calcular el promedio de tres
calificaciones. Las notas pueden contener decimales, por ejemplo, 7.5, 8.25 y 9.
Desarrolle un programa que:
• Solicite las tres calificaciones.
• Convierta cada entrada al tipo numérico apropiado.
• Compruebe que ninguna conversión produzca un valor inválido.
• Calcule y muestre el promedio solamente cuando las tres entradas sean
numéricas.
• Muestre un mensaje de error si alguna entrada contiene letras u otro dato que no
pueda convertirse.
Pruebe el programa ingresando primero tres notas válidas y después una combinación que
incluya la palabra "ocho".3
Ejercicio 3: Promedio redondeado
El sistema de registro académico recibe el promedio final de un estudiante como una
cadena de texto, por ejemplo, "7.86".
Desarrolle un programa que:
• Capture el promedio como texto.
• Convierta el dato a un número decimal.
• Verifique que la conversión sea válida.
• Redondee el promedio al entero más cercano.
• Muestre el valor original convertido y el resultado redondeado.
Investigue qué función de JavaScript o TypeScript puede utilizarse para redondear un
número al entero más cercano.
Ejercicio 4: Validación de una recarga
Un pequeño negocio registra el monto de las recargas telefónicas realizadas por sus
clientes. El monto ingresado desde la consola se recibe como texto y debe convertirse antes
de utilizarse.
Desarrolle un programa que solicite:
• Nombre del cliente.
• Monto de la recarga.
Convierta el monto a un número decimal y muestre:
• Nombre del cliente.
• Valor escrito originalmente.
• Monto después de la conversión.
• Tipo del dato antes de convertirlo.
• Tipo del dato después de convertirlo.
• Resultado de comprobar la conversión mediante isNaN().
Pruebe el programa con 5, 10.50, cinco y @. Explique qué representan los resultados true y
false mostrados por isNaN().
Ejercicio 5: Calculadora de propina
Un restaurante de la zona oriental desea proporcionar a sus clientes una herramienta
sencilla para calcular una propina sugerida.
Cree un programa que solicite el subtotal de la cuenta y el porcentaje de propina. Como
ambos datos se reciben como texto, deberá convertirlos antes de calcular:
• El monto correspondiente a la propina.
• El total de la cuenta con la propina incluida.
Muestre un resumen con el subtotal, porcentaje, propina y total. También muestre el
resultado de comprobar con isNaN() cada uno de los valores convertidos.
Ejecute el programa con datos numéricos y después con una palabra o símbolo. Observe
cómo una conversión inválida afecta los cálculos posteriores.
No es necesario impedir el cálculo cuando la entrada sea incorrecta. El objetivo es
identificar el efecto que produce NaN.
Ejercicio 6: Comparación entre parseInt() y parseFloat()
Un equipo de desarrollo está investigando cómo se comportan parseInt(), parseFloat() e
isNaN() cuando reciben diferentes cadenas.
Utilice las siguientes entradas:
"125.75"
"125.75 USD"
"Precio: 125.75"
Aplique a cada entrada:
• parseInt() utilizando la base decimal.
• parseFloat().
• isNaN() sobre cada resultado convertido.
Muestre los resultados en la consola y complete la siguiente tabla:
Entrada Resultado con
parseInt()
Resultado con
parseFloat()
¿Produjo
NaN?
"125.75"
"125.75 USD"
"Precio:
125.75"
Finalmente, escriba como comentario dentro del archivo una conclusión breve que
responda:
1. ¿Qué diferencia encontró entre parseInt() y parseFloat()?
2. ¿Qué sucede cuando una cadena comienza con números?
3. ¿Qué sucede cuando una cadena comienza con texto?
4. ¿Qué significa que isNaN() muestre true?
