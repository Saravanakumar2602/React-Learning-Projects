import { useState } from 'react';
import './QrCode.css';

function QrCode() {

    const [Img,setImg] = useState("");
    const [loading,setLoading] = useState(false);
    const [data,setData] = useState("https://saravanakumarg-portfolio.netlify.app");
    const [size, setsize] = useState(150);

    async function generateQR(){
        setLoading(true);
        try{
            const url = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${data}`;
            setImg(url);
        }catch(error){
            console.error("Error generating QR code:", error);
        }finally{
            setLoading(false);
        }
}

    function downloadQR(){
        fetch(Img)
        .then((response) => response.blob())
        .then((blob) => {
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = "QRCode.png";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        })
        .catch((error) => {
            console.error("Error downloading QR code:", error);
        });
    }

    return (
    <div className='container'>
        <h1>QR Code Generator</h1>
        {loading && <p>Loading Please wait ....</p>}
        {Img && <img src={Img} className='qr-img'/>}
        <div>
            <label htmlFor='inputData' className='inputLabel'>Enter QR Data :</label>
            <input type="text" id="inputData" placeholder='eg:https://saravanakumarg-portfolio.netlify.app' onChange={(e)=>{setData(e.target.value)}} />
            <label htmlFor='inputData' className='inputLabel'>Enter QR Size :</label>
            <input type="text" id="inputSize" placeholder='eg:150' onChange={(e)=>{setsize(e.target.value)}} />

            <button className='generate-button' onClick={generateQR} disabled={loading}>Generate QR Code</button>
            <button className='download-button' onClick={downloadQR}>Download QR Code</button>
        </div>
        <p>Designed by Saravanakumar G</p>

    </div>);
}

export default QrCode;