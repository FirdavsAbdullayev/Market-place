import { useState } from "react"
import styles from "./sign.module.css"
import axios from "axios"
import { Link } from "react-router-dom"

let API = "http://localhost:3000/users"

const Sign = () => {

    const [Fullname, setFullname] = useState("")
    const [Login, setLogin] = useState("")
    const [Password, setPassword] = useState("")
    const [Age, setAge] = useState("")

    async function handleSubmit(e) {
        e.preventDefault()

        const newUser = {
            fullname: Fullname,
            login: Login,
            password: Password,
            age: Age
        }

        try {
            await axios.post(API, newUser)
        } catch (err) {
            console.log(err)
            
        }finally{

        }

    }
    
    return (
        <div className={styles.Wrapper}>
            <form className={styles.LoginForm} onSubmit={handleSubmit}>
                <h1 className={styles.Title}>
                    Sign in
                </h1>

                <input
                    type="text"
                    placeholder="FullName"
                    className={styles.Inp}
                    onChange={(e) => {
                        setFullname(e.target.value)
                        localStorage.setItem("Fullname", Fullname)
                    }
                    }
                    autoComplete="off"
                    />

                <input
                    type="text"
                    placeholder="Login"
                    className={styles.Inp}
                    onChange={(e) => setLogin(e.target.value)}
                    autoComplete="off"
                    />

                <input
                    type="password"
                    placeholder="Password"
                    className={styles.Inp}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="off"
                    />

                <input
                    type="number"
                    placeholder="Age"
                    className={styles.Inp}
                    onChange={(e) => setAge(e.target.value)}
                    autoComplete="off"
                    />

                <br />

                <button className={styles.LogBtn} type="submit" >
                    <Link className={styles.Note} to="/Log">Sign in</Link>
                </button>

            </form>
        </div>
    )
}

export default Sign