import React from "react";
interface State{
    day: string;
    submit: string;
}
export default class Exercise03 extends React.Component<{}, State> {
    constructor(props: {}){
        super(props);
        this.state={day: "", submit: ""};
    }
    componentDidMount() {
        const save =localStorage.getItem("day");
        if(save){
            this.setState({day: save, submit: save});
        }
    }
    handleChange=(event: React.ChangeEvent<HTMLInputElement>)=>{
        this.setState({day: event.target.value});
    };
    handleSubmit=(event: React.FormEvent)=>{
        event.preventDefault();
        this.setState({submit: this.state.day});
        localStorage.setItem("day", this.state.day);
    };
    render() {
        return (
        <div>
            <form onSubmit={this.handleSubmit}>
                <label>Ngay sinh</label>
                <input type="date" value={this.state.day} onChange={this.handleChange}/>
                <button type="submit">Submit</button>
            </form>
        </div>
        )
    }
}