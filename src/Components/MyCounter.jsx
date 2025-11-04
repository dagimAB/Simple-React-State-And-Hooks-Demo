import React, { Component } from 'react'
import CounterDisplayer from './CounterDisplayer.jsx';
import EvenCounterDisplayer from './EvenCounterDisplayer.jsx';


export default class MyCounter extends Component {
    constructor(){
        super();
        this.state = {
            count: 0,
        }
    }

    allClicksCounter = ()=>{
        this.setState((prevState)=>{
            return {count : prevState.count + 1}; 
        })
    }

    evenClicksCounter = ()=>{
        this.setState((prevState)=>{
            if(prevState.count % 2 === 0){

                return {count};
            }
        })
    }

  render() {
    return (
      <div>
        <button onClick={this.allClicksCounter}>Count</button>
        <CounterDisplayer count={this.state.count} />

        <EvenCounterDisplayer evenCount={this.state.count} />
      </div>
    )
  }
}
