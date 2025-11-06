let trafficLight = prompt("What is a Traffic Light 🚦").toLowerCase();
 switch (trafficLight){
    case "red" :
        swal("Stop 🛑", "wait for while", "error")
        break;
    case "yellow" :
        swal("Start 💤" , "Get Ready Soon", "warning")
        break;
   case "green" :
    swal("Go Away 😍", "Drive Safely" , "success")
 }
