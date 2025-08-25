import React from "react";

export default class Exercise09 extends React.Component {
    state = {
        colorInput: "#000000", submittedColor: ""
    };

    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ colorInput: event.target.value });
    };

    handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        this.setState({ submittedColor: this.state.colorInput });
    };
    
    render() {
        return (
        <div>
            <h2>
            Color:{" "}
            {this.state.submittedColor
                ? this.state.submittedColor
                : ""}
            </h2>
            <form onSubmit={this.handleSubmit}>
            <label>
                Form <br />
                Màu sắc <br />
                <input
                type="color"
                value={this.state.colorInput}
                onChange={this.handleChange}
                />
            </label>
            <br />
            <button type="submit">Submit</button>
            </form>
            {this.state.submittedColor && (
            <div/>
            )}
        </div>
        );
    }
}