function TableItem({ nama, nilai_pekanan, nilai_bulanan, nilai_akhir, kehadiran, }) {
    const statusKelulusan = nilai_bulanan  >= 70 && nilai_pekanan >= 70 && nilai_akhir >= 75 && kehadiran >= 80 ? "Lulus" : "Remedial";

return (
    <tr style={{
        border: "1px solid",
        padding: "12px",
        margin: "10px",
        borderRadius: "8px",
    }}>
        <td>Nama: {nama}</td>
        <td>Status kelulusan: {statusKelulusan} </td>
        <td>Nilai pekanan: {nilai_pekanan}</td>
        <td>Nilai bulanan: {nilai_bulanan}</td>
        <td>Nilai Akhir: {nilai_akhir}</td>
        <td>Kehadiran: {kehadiran}</td>
    </tr>
)
}

export default TableItem;