
    const List_Keys = () => {
        let stu = [
            {name:"abc",marks:55,id:1},
            {name:"xxyz",marks:55,id:2},
            {name:"pqr",marks:35,id:3}
        ]
    return (

        <div>
            {stu.map(stu => (
                <div key={stu.id}>
                    {/* if({stu.marks > 50}){
                        <h2>{stu.name}</h2>
                    } */}
                    {stu.marks>50 ? <h3>{stu.name} passed</h3> : <h3>failed</h3>}
                </div>
            ))}
        </div>
    )
    }

    export default List_Keys