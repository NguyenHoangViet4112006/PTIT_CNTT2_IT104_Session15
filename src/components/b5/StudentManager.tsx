import React from "react";
import StudentTable from "./StudentTable";

export interface Student {
    id: string;
    name: string;
    dob: string;
    email: string;
    status: boolean;
}

interface State {
    students: Student[];
}
export default class StudentManager extends React.Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
        students: [
            {
            id: "SV001",
            name: "Nguyễn Văn A",
            dob: "21/12/2023",
            email: "nva@gmail.com",
            status: true,
            },
            {
            id: "SV002",
            name: "Nguyễn Thị B",
            dob: "21/11/2022",
            email: "ntb@gmail.com",
            status: false,
            },
        ],
        };
    }
    render() {
        return (
        <div>
            <h2>Quản lý sinh viên</h2>
            <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 10,
            }}
            >
            <div>
                <select>
                <option>Sắp xếp theo tuổi</option>
                <option>Sắp xếp theo tên</option>
                </select>
                <input
                placeholder="Tìm kiếm từ khóa theo tên hoặc email"
                style={{ marginLeft: 10 }}
                />
            </div>
            <button
                style={{
                background: "blue",
                color: "white",
                padding: "5px 10px",
                border: "none",
                }}
            >
                Thêm mới sinh viên
            </button>
            </div>
            <StudentTable students={this.state.students} />
            <div style={{ marginTop: 20, textAlign: "center" }}>
            <button>{"<"}</button>
            <button>1</button>
            <button>2</button>
            <button>3</button>
            <button>{">"}</button>
            </div>
        </div>
        );
    }
}