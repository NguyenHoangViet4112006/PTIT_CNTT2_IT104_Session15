import React from "react";
import { Student } from "./StudentManager";
import StudentRow from "./StudentRow";

interface Props {
    students: Student[];
}

export default class StudentTable extends React.Component<Props> {
    render() {
        return (
        <table border={1} cellPadding={10} cellSpacing={0} width="100%">
            <thead>
            <tr>
                <th>STT</th>
                <th>Mã sinh viên</th>
                <th>Tên sinh viên</th>
                <th>Ngày sinh</th>
                <th>Email</th>
                <th>Trạng thái</th>
                <th>Chức năng</th>
            </tr>
            </thead>
            <tbody>
            {this.props.students.map((sv, index) => (
                <StudentRow key={sv.id} student={sv} index={index} />
            ))}
            </tbody>
        </table>
        );
    }
}