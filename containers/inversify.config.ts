import "reflect-metadata";
import { Container } from "inversify";
import { TYPES } from "../types";
import { OrangeLoginPage } from "../pages/OrangeLoginPage";
import { IorangeHrmsLoginPage } from "../interfaces/IorangeHrmsLoginPage";

const container = new Container();

// Bind the interface to the implementation
container.bind<IorangeHrmsLoginPage>(TYPES.IorangeHrmsLoginPage)
    .to(OrangeLoginPage)
    .inTransientScope();

export { container };