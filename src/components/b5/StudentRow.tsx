import React from "react";
import { Student } from "./StudentManager";

interface Props {
student: Student;
index: number;
}

export default class StudentRow extends React.Component<Props> {
    render() {
        const { student, index } = this.props;
        return (
        <tr>
            <td>{index + 1}</td>
            <td>{student.id}</td>
            <td>{student.name}</td>
            <td>{student.dob}</td>
            <td>{student.email}</td>
            <td>
            {student.status ? (
                <span style={{ color: "green"}}>
                Đang hoạt động
                </span>
            ) : (
                <span style={{ color: "red"}}>
                Ngừng hoạt động
                </span>
            )}
            </td>
            <td>
            <button style={{ marginRight: 5 }}>Chặn</button>
            <button style={{ marginRight: 5 }}>Sửa</button>
            <button style={{ marginRight: 5 }}>Xóa</button>
            </td>
        </tr>
        );
    }
}