/**
 * usePagination Hook
 * Manages pagination state for tables and lists.
 * Based on: docs/specification/06_Project_Structure.md
 */

import { useState } from 'react';

/**
 * @param {object} options
 * @param {number} [options.initialPage=0] - 0-indexed page
 * @param {number} [options.initialRowsPerPage=10]
 * @returns {object} pagination state and handlers
 */
const usePagination = ({ initialPage = 0, initialRowsPerPage = 10 } = {}) => {
  const [page, setPage] = useState(initialPage);
  const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const resetPagination = () => {
    setPage(initialPage);
    setRowsPerPage(initialRowsPerPage);
  };

  /**
   * Slice a full data array to the current page's items
   * @param {Array} data
   * @returns {Array}
   */
  const paginate = (data) =>
    data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return {
    page,
    rowsPerPage,
    handleChangePage,
    handleChangeRowsPerPage,
    resetPagination,
    paginate,
  };
};

export default usePagination;
