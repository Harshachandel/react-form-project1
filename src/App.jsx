import Form from "./Layout/Form"
import Header from "./Layout/Header"
import iphoneImage from "./assets/i phone 17 pro.jpg"

function App(){
    return(
        <>
            <Header/>
            <h1 className="display-3 my-5 main-heading">Tech IT Institute Registration </h1>
            {/* <img src={iphoneImage} alt="i phone 17 Pro" width={1513}/> */}
            <Form/>
            
        </>
    )
}

export default App
