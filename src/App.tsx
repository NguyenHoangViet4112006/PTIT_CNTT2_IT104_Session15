import React from "react";
import Exercise01 from "./components/Exercise01";
import Exercise02 from "./components/Exercise02";
import Exercise03 from "./components/Exercise03";
import Exercise04 from "./components/Exercise04";
import StudentManager from "./components/b5/StudentManager";
import ListPost from "./components/b6/ListPost";
import Exercise07 from "./components/Exercise07";
import Exercise08 from "./components/Exercise08";
export default class App extends React.Component {
  render() {
    return (
      <>
        <Exercise01 />
        <Exercise02 />
        <Exercise03 />
        <Exercise04 />
        <StudentManager />
        <ListPost/>
        <Exercise07/>
        <Exercise08/>
      </>
    );
  }
}