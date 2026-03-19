import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import TextArea from "../../components/form/input/TextArea";
import { UpdateFaq, singleFaqGet } from "../../api/services/home";

export default function EditFaq() {
  const navigate = useNavigate();
  const { id } = useParams();


  const [form, setForm] = useState({
    question: "",
    answer: ""
  });


  useEffect(() => {
    getSinglefaq();
  }, [id]);


  // get single faq by id
  let getSinglefaq = async () => {
    let res = await singleFaqGet(id);
    // console.log(res.data.data)
    setForm(res.data.data)
  }

  // update faq
  let updateFaq = async () => {
    console.log(form);
    await UpdateFaq(id, {
      "question": form.question,
      "answer": form.answer
    });
  }


  /* -------- SUBMIT -------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateFaq();
      toast.success("FAQ updated successfully");
      navigate("/faq");
    } catch (error) {
      toast.error("Update failed");
    }
  };


  /* -------- HANDLE CHANGE -------- */
  const handleChange = (e, name) => {
    let data = { ...form };
    data[name] = e.target.value;
    setForm({ ...form, ...data });
  };


  return (
    <>
      <PageBreadcrumb pageTitle="Edit FAQ" />

      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        {/* Section */}
        <form>

          <div className="mb-6">

            <div className="grid lg:grid-cols-1 md:grid-cols-2 gap-6">
              {/* Question */}
              <div>
                <Label>Question</Label>
                <Input

                  value={form.question}
                  onChange={(e) => handleChange(e, "question")}
                  placeholder="Enter FAQ question"
                />
              </div>

              {/* Answer */}
              <div className="mb-6">
                <Label>Answer</Label>
                <TextArea
                  value={form.answer}
                  onChange={(e) => handleChange(e, "answer")}
                  rows={5}
                  placeholder="Enter FAQ answer"
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => navigate("/faq")}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" onClick={handleSubmit}>
              Update FAQ
            </Button>
          </div>
        </form>

      </div>
    </>
  );
}
