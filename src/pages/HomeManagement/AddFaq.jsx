import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import TextArea from "../../components/form/input/TextArea";
import { Addfaq } from "../../api/services/home";


/* -------- INITIAL FORM -------- */
const initialFaqData = {
    question: "",
    answer: "",
};

export default function AddFaq() {
    const navigate = useNavigate();
    const [form, setForm] = useState(initialFaqData);

    /* -------- SUBMIT -------- */
    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await Addfaq(form);
        console.log(response)
    };


    /* -------- HANDLE CHANGE -------- */
    const handleChange = (value, key) => {
        setForm({
            ...form,
            [key]: value
        });
    };



    return (
        <>
            <PageBreadcrumb pageTitle="Add FAQ" />
            <form onSubmit={handleSubmit}>
                <div className="rounded-2xl border border-gray-200 bg-white p-6">
                    {/* Section */}
                    <div className="mb-6">

                        <div className="grid lg:grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Question */}
                            <div>
                                <Label>Question</Label>
                                <Input
                                    name="question"
                                    value={form.question}
                                    onChange={(e) => handleChange(e.target.value, "question")}
                                    placeholder="Enter FAQ question"
                                />
                            </div>
                            {/* Answer */}
                            <div className="mb-6">
                                <Label>Answer</Label>
                                <TextArea
                                    value={form.answer}
                                    onChange={(value) => handleChange(value, "answer")}
                                    rows={5}
                                    placeholder="Enter FAQ answer"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3">
                        <Button type="button" variant="outline" onClick={() => navigate("/faq")}>
                            Cancel
                        </Button>

                        <Button type="submit" variant="primary" >
                            Add
                        </Button>
                    </div>
                </div>
            </form>
        </>
    );
}
