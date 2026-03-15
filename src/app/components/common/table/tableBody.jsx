import React from "react";
import PropTypes from "prop-types";
import _ from "lodash";

const TableBody = ({ columns, data }) => {
    const renderCell = (item, column) => {
        if (column.element) return column.element(item);
        if (column.component) return column.component(item);
        return _.get(item, column.path, "");
    };

    return (
        <tbody>
            {data.map((item) => (
                <tr key={item._id}>
                    {Object.keys(columns).map((key) => (
                        <td key={key}>{renderCell(item, columns[key])}</td>
                    ))}
                </tr>
            ))}
        </tbody>
    );
};

TableBody.propTypes = {
    columns: PropTypes.object.isRequired,
    data: PropTypes.array.isRequired
};

export default TableBody;
