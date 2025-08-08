import fs from 'fs/promises'
import { input } from './utils.mjs'

export class CSV {
    constructor() {
        this.archivoActual = null
        this.carpetaCsvs = './csvs'
    }

    async inicializar() {
        try {
            await fs.mkdir(this.carpetaCsvs)
            console.log("Se creó la carpeta csvs, de una!")
        } catch {
            console.log(" La carpeta csvs ya estaba, seguimos de largo...")
        }
    }

    async crearArchivo() {
        console.log("\n=== CREAR ARCHIVO CSV ===")
        const nombre = await input("Che, ponele un nombre al archivo (sin .csv): ")
        
        const fecha = new Date()
        const nombreCompleto = `${nombre}_${fecha.getDate()}-${fecha.getMonth()+1}-${fecha.getFullYear()}.csv`
        const rutaArchivo = `${this.carpetaCsvs}/${nombreCompleto}`
        
        try {
            await fs.writeFile(rutaArchivo, "ID,Producto,Stock,Precio\n")
            this.archivoActual = nombreCompleto
            console.log(` Joya! Se creó el archivo: ${nombreCompleto}`)
        } catch(error) {
            console.log(" Uh, se pudrió todo creando el archivo:", error.message)
        }
    }

    async listarArchivos() {
        console.log("\n=== ARCHIVOS CSV DISPONIBLES ===")
        try {
            const archivos = await fs.readdir(this.carpetaCsvs)
            const csvFiles = archivos.filter(archivo => archivo.endsWith('.csv'))
            
            if(csvFiles.length === 0) {
                console.log("No hay ningún CSV todavía, metele que son pasteles")
                return null
            }
            
            console.log("\nEstos son los archivos que tenés:\n")
            csvFiles.forEach((archivo, index) => {
                console.log(`  ${index + 1}. ${archivo}`)
            })
            
            const opcion = await input("\n¿Cuál querés usar? (número): ")
            const indice = parseInt(opcion) - 1
            
            if(indice >= 0 && indice < csvFiles.length) {
                this.archivoActual = csvFiles[indice]
                console.log(`Listo, trabajando con: ${this.archivoActual}`)
                return this.archivoActual
            } else {
                console.log(" Ese número no existe maestro...")
                return null
            }
        } catch(error) {
            console.log("Error listando archivos:", error.message)
            return null
        }
    }

    async leerCSV() {
        if(!this.archivoActual) {
            console.log("Primero elegí un archivo capo")
            await this.listarArchivos()
            if(!this.archivoActual) return
        }
        
        console.log(`\n=== CONTENIDO DE ${this.archivoActual} ===\n`)
        
        try {
            const contenido = await fs.readFile(`${this.carpetaCsvs}/${this.archivoActual}`, 'utf-8')
            const lineas = contenido.trim().split('\n')
            
            if(lineas.length <= 1) {
                console.log("El archivo está vacío, no hay productos cargados todavía")
                return
            }
            
            console.log("┌────────┬────────────────────────┬──────────┬────────────┐")
            console.log("│   ID   │       Producto         │  Stock   │   Precio   │")
            console.log("├────────┼────────────────────────┼──────────┼────────────┤")
            
            for(let i = 1; i < lineas.length; i++) {
                const [id, producto, stock, precio] = lineas[i].split(',')
                const idPad = (id || '').padEnd(6)
                const prodPad = (producto || '').padEnd(22)
                const stockPad = (stock || '').padEnd(8)
                const precioPad = ('$' + (precio || '')).padEnd(10)
                
                console.log(`│ ${idPad} │ ${prodPad} │ ${stockPad} │ ${precioPad} │`)
            }
            console.log("└────────┴────────────────────────┴──────────┴────────────┘")
            
        } catch(error) {
            console.log("Error leyendo el archivo:", error.message)
        }
    }

    async agregarProducto() {
        if(!this.archivoActual) {
            console.log("\n⚠️ Che, primero elegí un archivo")
            await this.listarArchivos()
            if(!this.archivoActual) return
        }
        
        console.log("\n=== AGREGAR PRODUCTO NUEVO ===")
        
        const id = await input("ID del producto: ")
        const producto = await input("Nombre del producto: ")
        const stock = await input("Stock disponible: ")
        const precio = await input("Precio: ")
        
        const nuevaLinea = `${id},${producto},${stock},${precio}\n`
        
        try {
            await fs.appendFile(`${this.carpetaCsvs}/${this.archivoActual}`, nuevaLinea)
            console.log("Producto agregado, un golazo")
        } catch(error) {
            console.log("Error agregando el producto:", error.message)
        }
    }

    async borrarProducto() {
        if(!this.archivoActual) {
            console.log("Elegí un archivo primero, dale")
            await this.listarArchivos()
            if(!this.archivoActual) return
        }
        
        console.log("\n=== BORRAR PRODUCTO ===")
        const idBorrar = await input("ID del producto a borrar: ")
        
        try {
            const contenido = await fs.readFile(`${this.carpetaCsvs}/${this.archivoActual}`, 'utf-8')
            const lineas = contenido.trim().split('\n')
            
            const nuevasLineas = [lineas[0]]
            let encontrado = false
            
            for(let i = 1; i < lineas.length; i++) {
                const [id] = lineas[i].split(',')
                if(id !== idBorrar) {
                    nuevasLineas.push(lineas[i])
                } else {
                    encontrado = true
                }
            }
            
            if(encontrado) {
                await fs.writeFile(`${this.carpetaCsvs}/${this.archivoActual}`, nuevasLineas.join('\n') + '\n')
                console.log("Producto eliminado, chau chau adiós!")
            } else {
                console.log("No encontré ningún producto con ese ID...")
            }
            
        } catch(error) {
            console.log("Error borrando el producto:", error.message)
        }
    }
}