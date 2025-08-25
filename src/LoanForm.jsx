import './Style.css'
import Modal from './Modal'
import { useState } from 'react'

export default function LoanForm() {
    const [errorMessage, setErrorMessage] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [loanInputs, setLoanInputs] = useState ({
        name: '',
        phoneNumber: '',
        age: '',
        isEmployee: false,
        salaryRange: '',
    })

    function handleFormSubmit(event) {
        event.preventDefault()

        setErrorMessage(null)
        const {age, phoneNumber} = loanInputs;
        if (phoneNumber.length < 10 || phoneNumber.length > 12) {
            setErrorMessage("Phone Number Fromat Is Incorrect")
            
        } else if (age < 18 || age > 100) {
            setErrorMessage("The Age Is Not Allowed")
        }
        setShowModal(true)
    }

    const btnIsDisabled = loanInputs.name == "" || loanInputs.age == "" || loanInputs.phoneNumber == "";

    let btnClasses = "";
    if (btnIsDisabled == true) {
        btnClasses = "disabled"
    } else {
        btnClasses = ""
    }

    function handleDivClick() {
        if(showModal == true) {
            setShowModal(false)
        }
    }
    return (
        <div onClick={handleDivClick} className='container'>
            <form>
                <h1>Requesting a Loan</h1>
                <hr />

                <div className="inpData">
                    <label>Name</label>
                    <input type="text" value={loanInputs.name} onChange={(event) => setLoanInputs({...loanInputs, name: event.target.value})}/>

                    <label>Phone Number</label>
                    <input type="number" value={loanInputs.phoneNumber} onChange={(event) => setLoanInputs({...loanInputs, phoneNumber: event.target.value})}/>

                    <label>Age</label>
                    <input type="text" value={loanInputs.age} onChange={(event) => setLoanInputs({...loanInputs, age: event.target.value })}/>
                </div>

                <div className="inpCh">
                    <label>Are You An Employee?</label>
                    <input type="checkbox" checked={loanInputs.isEmployee} onChange={(event) => setLoanInputs({...loanInputs, isEmployee: event.target.check}) }/>

                    <label className='salary'>Salary</label>
                    <select value={loanInputs.salaryRange} onChange={(event) => setLoanInputs({...loanInputs, salaryRange: event.target.value})}>
                        <option>Less Than 500$</option>
                        <option>Between 500$ And 200</option>
                        <option>Above 200</option>
                    </select>

                    <button className={btnClasses} onClick={handleFormSubmit} disabled={btnIsDisabled}>Submit</button>
                </div>

                <Modal errormesseg={errorMessage} isVisible={showModal}/>
            </form>
        </div>
    )
}