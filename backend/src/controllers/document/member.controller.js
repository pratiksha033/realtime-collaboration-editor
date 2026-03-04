const memberService = require("../../services/document/member.service");

const addMember = async(req, res) => {
    try{
        const {email, role} = req.body;

        const member = await memberService.addMember(
            req.params.documentId,
            email,
            role
        );

        res.status(201).json(member);
    } catch(error) {
        res.status(400).json({error: error.message});
    }
};

const getMembers = async(req,res) => {
    try {
        const members = await memberService.getMembers(req.param.documentId);

        res.json(members);

    } catch(error) {
        res.status(400).json({error: error.message});
    }
};

module.exports = {
    addMember,
    getMembers
};