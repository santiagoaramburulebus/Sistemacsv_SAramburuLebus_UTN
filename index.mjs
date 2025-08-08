import { CSV } from './csv.mjs'
import { input } from './utils.mjs'

async function menuPrincipal() {
    const csv = new CSV()
    await csv.inicializar()
    
    console.log("\n")
    console.log("╔═══════════════════════════════════════╗")
    console.log("║   SISTEMA CSV - Versión 1.0           ║")
    console.log("╚═══════════════════════════════════════╗")
    
    let salir = false
    
    while(!salir) {
        console.log("\n╔═══════════════════════════════════════╗")
        console.log("║            MENÚ PRINCIPAL              ║")
        console.log("╠═══════════════════════════════════════╣")
        console.log("║  1. Crear archivo CSV nuevo            ║")
        console.log("║  2. Listar archivos CSV                ║")
        console.log("║  3. Leer CSV (mostrar tabla)           ║")
        console.log("║  4. Agregar producto                   ║")
        console.log("║  5. Borrar producto                    ║")
        console.log("║  6. Salir (nos vemos en Disney)        ║")
        console.log("╚═══════════════════════════════════════╝")
        
        const opcion = await input("\n¿Qué hacemos jefe? (1-6): ")
        
        switch(opcion) {
            case '1':
                await csv.crearArchivo()
                break
            case '2':
                await csv.listarArchivos()
                break
            case '3':
                await csv.leerCSV()
                break
            case '4':
                await csv.agregarProducto()
                break
            case '5':
                await csv.borrarProducto()
                break
            case '6':
                salir = true
                console.log("\n")
                console.log("╔═══════════════════════════════════════╗")
                console.log("║   ¡Chau pescado! Nos vemos pronto     ║")
                console.log("╚═══════════════════════════════════════╗")
                console.log("\n")
                break
            default:
                console.log("Esa opción no existe, metele un número del 1 al 6")
        }
    }
}

menuPrincipal().catch(error => {
    console.log("Error fatal:", error.message)
    process.exit(1)
})