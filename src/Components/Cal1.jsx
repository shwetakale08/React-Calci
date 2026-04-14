import React from 'react'
import styles from './Cal1.module.css'

const Cal1 = (props) => {
    return (<div className={styles.container}>
        {
            props.arr1.map((val)=>{
                return <button onClick={() => props.onButtonClick(val)} className={styles.btn}>{val}</button>
            })
        }
    </div>

    )
}

export default Cal1
