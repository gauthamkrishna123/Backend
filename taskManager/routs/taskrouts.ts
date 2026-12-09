import  express from "express"

import { createTask,getTask,getTaskById ,deleteTask,updateTask} from "../controllers/taskControllers.js"

const router = express.Router();

router.post("/task",createTask)
router.delete("/:id",deleteTask)
router.put("/:id",updateTask)
router.get("/tasks",getTask);
router.get("/:id",getTaskById)

export default router