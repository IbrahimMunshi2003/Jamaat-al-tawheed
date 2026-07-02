import "./DataTable.css";

import { FaEdit, FaTrash } from "react-icons/fa";

function DataTable({
  title,
  buttonText,
  onAdd,
  columns,
  data,
  onEdit,
  onDelete,
}) {
  return (
    <div className="table-container">

      <div className="table-header">

        <h2>{title}</h2>

        <button onClick={onAdd}>
          {buttonText}
        </button>

      </div>

      <table>

        <thead>

          <tr>

            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {data.length === 0 ? (

            <tr>

              <td colSpan={columns.length + 1}>
                No Data Found
              </td>

            </tr>

          ) : (

            data.map((item) => (

              <tr key={item._id}>

                {columns.map((col) => (

                  <td key={col}>

                    {item[col.toLowerCase()]}

                  </td>

                ))}

                <td>

                  <button
                    className="edit-btn"
                    onClick={() => onEdit(item)}
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDelete(item._id)}
                  >
                    <FaTrash />
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}

export default DataTable;