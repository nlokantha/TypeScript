
// Exclude<U,V> -> remove from U those types that are assignable to V
// Extract<U,V> -> keep those types from U that are assignable to V


type EventType1 = "click" | "hover" | "scroll" | "keydown" | "keyup"

type EventType2 = Exclude<EventType1,"hover">

function handleEvent(event:EventType2){
    console.log(`Handling event: ${event}`)
}

handleEvent("click")
// handleEvent("hover") // Error


type EventType3 = "create" | "update" | "delete" | "read" 
type EventType4 = Extract<EventType3,"create" | "delete">

function handleEvent2(event:EventType4){
    console.log(`Handling event: ${event}`)
}

handleEvent2("create")
// handleEvent2("update") // Error


type MayBeNumber = number | null | undefined
type cleanNumber = NonNullable<MayBeNumber>

function processNumber(num:cleanNumber){
    console.log(`Processing number: ${num}`)
}

processNumber(42)
// processNumber(null) // Error
// processNumber(undefined) // Error
