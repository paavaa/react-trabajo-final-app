import {
    collection,
    addDoc,
    getDocs,
    getDoc,
    doc,
    updateDoc,
    deleteDoc,
    serverTimestamp,
    query,
    orderBy
} from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';

const tasksCollection = collection(db, 'tasks');

// Crear una nueva tarea
export const createTask = async (taskData) => {
    try {
        const docRef = await addDoc(tasksCollection, {
            ...taskData,
            studentId: taskData.studentId || 'ESTUDIANTE001', // ID del estudiante
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        });
        return { id: docRef.id, success: true };
    } catch (error) {
        console.error('Error al crear la tarea:', error);
        throw error;
    }
};

// Obtener todas las tareas (ordenadas por fecha de creación, más recientes primero)
export const getTasks = async () => {
    try {
        const q = query(tasksCollection, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const tasks = [];

        querySnapshot.forEach((doc) => {
            tasks.push({
                id: doc.id,
                ...doc.data()
            });
        });

        return tasks;
    } catch (error) {
        console.error('Error al obtener las tareas:', error);
        throw error;
    }
};

// Obtener una tarea por ID
export const getTaskById = async (id) => {
    try {
        const docRef = doc(db, 'tasks', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return {
                id: docSnap.id,
                ...docSnap.data()
            };
        } else {
            throw new Error('Tarea no encontrada');
        }
    } catch (error) {
        console.error('Error al obtener la tarea:', error);
        throw error;
    }
};

// Actualizar una tarea
export const updateTask = async (id, taskData) => {
    try {
        const docRef = doc(db, 'tasks', id);
        await updateDoc(docRef, {
            ...taskData,
            updatedAt: serverTimestamp()
        });
        return { success: true };
    } catch (error) {
        console.error('Error al actualizar la tarea:', error);
        throw error;
    }
};

// Eliminar una tarea
export const deleteTask = async (id) => {
    try {
        const docRef = doc(db, 'tasks', id);
        await deleteDoc(docRef);
        return { success: true };
    } catch (error) {
        console.error('Error al eliminar la tarea:', error);
        throw error;
    }
};