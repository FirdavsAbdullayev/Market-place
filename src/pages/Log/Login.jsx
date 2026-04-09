import { useEffect, useState } from "react"
import styles from "./login.module.css"
import axios from "axios"
import { Link } from "react-router-dom"

let API = "http://localhost:3000/users"

const Login = () => {

    const [Action, setAction] = useState("")
    const [Users, setUsers] = useState([])
    const [LoginInpValue, setLoginInpValue] = useState("")
    const [PasswordInpValue, setPasswordInpValue] = useState("")
    useEffect(() => {
      async function getData() {
        let res = await axios.get(API)
        setUsers(res.data);
      }
      getData()
    }, [])
    

  return (
    <div className={styles.Wrapper}>
        <form action={Action} className={styles.LoginForm}>
            <h1 className={styles.Title}>
                Log in
            </h1>

            <input type="text" autoComplete="off" placeholder="Login"  className={styles.Inp} onChange={(e) => {
                setLoginInpValue(e.target.value)
            }}/>
            <input type="password" autoComplete="off" placeholder="Password" className={styles.Inp} onChange={(e) => {
                setPasswordInpValue(e.target.value)
            }}/>

            <br />

            <button className={styles.LogBtn} onClick={() => {
                Users.map(item => {
                    (item.login.toLowerCase() == LoginInpValue.toLowerCase() && item.password.toLowerCase() == PasswordInpValue.toLowerCase()) ? setAction("Shop") : ""
                })
            }}>
                Log
            </button>

            <br />

            <Link className={styles.Note} to="/Sign">Don't you have a account</Link>
        </form>
    </div>
  )
}

export default Login