import React from "react";

interface State {
    email: string;
    submittedEmail: string;
}

export default class Exercise01 extends React.Component<{}, State> {
    constructor(props: {}) {
        super(props);
        const savedEmail = localStorage.getItem("email") || "";
        this.state = { email: savedEmail, submittedEmail: savedEmail };
    }

    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ email: event.target.value });
    };

    handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        this.setState({ submittedEmail: this.state.email });


        localStorage.setItem("email", this.state.email);
    };
    render() {
        return (
        <div>
            <form onSubmit={this.handleSubmit}>
            <h2>Form</h2>
            <label>Email </label>
            <input
                type="email"
                value={this.state.email}
                onChange={this.handleChange}
            />
            <button type="submit">Submit</button>
            </form>
        </div>
        );
    }
}