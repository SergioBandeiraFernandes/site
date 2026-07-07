import {type Request,type Response} from "express";

function index (req: Request, res: Response, next: any){
    res.render("index");
};

function sobrenos (req: Request, res: Response, next: any){
    res.render("sobrenos");
};

export default {index, sobrenos};
