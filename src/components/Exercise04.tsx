import React from "react";
interface State{
    progress: number;
    submit: boolean;
}
export default class Exercise04 extends React.Component<{}, State>{
    constructor(props: {}){
        super(props);
        this.state={progress: 0, submit: false};
    }
    handleChange=(event: React.ChangeEvent<HTMLInputElement>)=>{
        this.setState({progress: Number(event.target.value)});
    };
    handleSubmit=(event:React.FormEvent)=>{
        event.preventDefault();
        this.setState({submit: true});
    }
    render(){
        return(
            <div>
                <form onSubmit={this.handleSubmit}>
                    <label >Tiến độ hoàn thành: {this.state.submit ? `${this.state.progress}%`: "%"}</label>
                    <input type="range" value={this.state.progress} onChange={this.handleChange}/>
                    <button type="submit">Submit</button>
                </form>
            </div>
        )
    }
}