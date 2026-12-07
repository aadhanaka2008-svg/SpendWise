
import api from "./axios";

export const addExpense = (data) => {
    return api.post("expenses/add", data);
};

export const getExpenses = () => {
    return api.get("expenses/all");
};

export const updateExpense = (id, data) => {
    return api.put(`expenses/update/${id}`, data);
};

export const deleteExpense = (id) => {
    return api.delete(`expenses/delete/${id}`);
};
