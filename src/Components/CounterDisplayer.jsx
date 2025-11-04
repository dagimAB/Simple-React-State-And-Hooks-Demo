import React, { Component } from 'react'

export default class CounterDisplayer extends Component {
  render() {
    return (
      <div>
        <div className="wholeNumber">
          <h1>Whole number counter</h1>
          <h3>Clicked {this.props.count} times</h3>
        </div>
        <br /><hr /><br />

      </div>
    );
  }
}
