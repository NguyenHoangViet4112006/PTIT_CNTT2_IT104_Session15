import React from "react";

interface State {
    time: Date;
}
export default class Clock extends React.Component<{}, State> {
    private timerID: NodeJS.Timeout | undefined;
    constructor(props: {}) {
        super(props);
        this.state = { time: new Date() };
    }

    componentDidMount() {
        this.timerID = setInterval(() => {
        this.setState({ time: new Date() });}, 1000);
    }
    componentWillUnmount() {
        if (this.timerID) {
        clearInterval(this.timerID);
        }
    }
    render() {
        const { time } = this.state;
        return (
        <div>
            <h2>
            Thời gian hiện tại:{" "}
            {time.getHours().toString().padStart(2, "0")} :{" "}
            {time.getMinutes().toString().padStart(2, "0")} :{" "}
            {time.getSeconds().toString().padStart(2, "0")}
            </h2>
        </div>
        );
    }
}