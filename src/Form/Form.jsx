import { useState } from 'react';
import './Form.css';

function Form() {

    const [User, setUser] = useState({
        name:"Saravanakumar G",
        age: 18,
        gender: "Male",
        isMarried: true,
        country: "India"
    });

    function changeHandler(e){
        const name = e.target.name;
        const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
        setUser({...User, [name]: value});

    }

    return ( 
        <>
        <table>
            <tablebody>
                <tr>
                    <td>Name</td>
                    <td>{User.name}</td>
                </tr>
                <tr>
                    <td>Age</td>
                    <td>{User.age}</td>
                </tr>
                <tr>
                    <td>Gender</td>
                    <td>{User.gender}</td>
                </tr>
                <tr>
                    <td>Marital Status</td>
                    <td>{User.isMarried ? "Marrid" : "Not Marrid"}</td>
                </tr>
                <tr>
                    <td>Country</td>
                    <td>{User.country}</td>
                </tr>
            </tablebody>
        </table>

        <form>
           <input type="text"  id="name" name='name' placeholder='Full Name' value={User.name} onChange={changeHandler}/>
           <input type="number" id="age" name='age' placeholder='Age' value={User.age} onChange={changeHandler}/>
           <div className="gender">
                <label htmlFor="male">
                    <input type="radio" name="gender" id="male" checked={User.gender === "Male"} value="Male" onChange={changeHandler}/>
                    Male
                </label>
                <label htmlFor="female">
                    <input type="radio" name="gender" id="female" checked={User.gender === "Female"} value="Female" onChange={changeHandler}/>
                    Female
                </label>
            </div>
            <label htmlFor="isMarried">
                <input type="checkbox" name="isMarried" id="isMarried" checked={User.isMarried} onChange={changeHandler}/>
                Marrid
            </label>
            <div className='country'>
                <label htmlFor="country">Select Country</label>
                <select name="country" id="country" value={User.country} onChange={changeHandler}>
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="UK">UK</option>
                    <option value="Canada">Canada</option>
                </select>

            </div>
            
        </form>
        </>
     );
}

export default Form;