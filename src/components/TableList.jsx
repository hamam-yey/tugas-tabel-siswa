import TableItem from "./TableItem"

function TableList({data}){
    return(
        <>
            {
                data.map((murid, index) => (
                    <TableItem key={index} {...murid}/>
                ))
            }
        </>
    )
}

export default TableList;