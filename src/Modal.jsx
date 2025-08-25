
export default function Modal({isVisible, errormesseg = null}) {
    if (isVisible) {
        return (
            <div style={{position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '100vh', height: '100vh', backgroundColor: 'rgba(0,0,0, 0.88)', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                <div style={{backgroundColor: '#ddd', width: '90%'}}>
                    {/* <h2 style={{ fontSize: '20px', padding: '10px 0'}}>The Form Has Been Submitted Successfully</h2> */}
                    <h2 style={{color: errormesseg ? "red" : "green", fontSize: '20px', padding: '10px 0'}}>{errormesseg != null ? errormesseg: "The Form Has Been Submitted Successfully"}</h2>
                </div>
            </div>
        )
    } else {
        return (<></>)
    }
}