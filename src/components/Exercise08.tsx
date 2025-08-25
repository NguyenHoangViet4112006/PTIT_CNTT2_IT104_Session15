import React from "react";

interface State {
    count: number;
}

export default class Counter extends React.Component<{}, State> {
    private timerID: NodeJS.Timeout | undefined;

    constructor(props: {}) {
        super(props);
        this.state = { count: 0 };
    }
    componentDidMount() {
        this.timerID = setInterval(() => {
        this.setState((prevState) => ({
            count: prevState.count === 10 ? 0 : prevState.count + 1,
        }));
        }, 1000);
    }

    componentWillUnmount() {
        if (this.timerID) {
        clearInterval(this.timerID);
        }
    }

    render() {
        return (
        <div>
            <h2>Giá trị Counter: {this.state.count}</h2>
        </div>
        );
}
}