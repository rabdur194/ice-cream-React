import React, { Component } from 'react';
import Builder from '../../components/Builder/Builder'
import classes from './IceCreamBuilder.module.css'
import IceCream from '../../components/IceCream/IceCream'


 export default class IceCreamBuilder extends Component {
    render(){
        return(
            <div className={[classes.container, 'container'].join(' ')}>
                <IceCream/>
                <Builder/>
            </div>
        )
    }
 } 