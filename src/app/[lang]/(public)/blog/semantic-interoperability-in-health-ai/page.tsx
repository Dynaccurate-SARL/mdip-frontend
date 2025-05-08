import PostWrapper from "@/components/landing/post-wrapper";

export default function BlogPost9() {
  return (
    <>
      <section className="flex flex-col gap-y-4 my-8 p-6 w-full bg-white/85 shadow-md items-center">
        <PostWrapper>
          <h2 className="text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-4">
            Semantic Interoperability in Health AI 
          </h2>
          <figure className="my-6 text-center">
            <img
              src="/assets/blog/semantic1a.jpg"
              alt="pills"
              width={900}
              className="my-4 mx-auto"
            />
          </figure>
          <div className="space-y-2">
            <p className="section-p font-semibold">Introduction</p>

            <p className="section-p">So this article will be a very high level tutorial to understand what semantic interoperability is in practice, and why it’s absolutely fundamental to health research and the development of clinical AIs.</p>

            <p className="section-p font-semibold">Caveats!</p>

            <p className="section-p">Before I begin – for the purposes of this deep dive, we’re not going to touch on the other basics of health data access – things like anonymisation of patient records, opt-outs, ethics and conditions of access etc. – which are regulatory and legal matters. These are absolutely fundamental to health data research as well, but they fall outside the scope of this particular article. Also, in this article I will be using a very simplistic description of Digital Medical Device. Clearly these are quite heavily regulated, so what I'm referring to is simply for broad illustration.</p>

            <p className="section-p font-semibold">Context</p>

            <p className="section-p">Okay, so let’s start. Imagine you want to build a Digital Medical Device (DMD) to improve health outcomes for a particular group of patients.</p>

            <p className="section-p">A common type of DMD is something which tracks a regular element of an individual patient’s health situation – such as their vital signs, or blood sugar, or medications dosing. All of these require constant tracking of the target values, looking for deviations from appropriate values and then alerting patient, carer and doctor when these occur.</p>

            <p className="section-p">Broadly speaking, this sort of DMD is often implemented with an IoT device that the patient wears or updates to gather the data on an ongoing basis, which in turn feeds an app or online cloud application and an AI which establishes when to alert patients and doctors.</p>

            <p className="section-p font-semibold">Data requirements</p>

            <p className="section-p">We will now look at a highly simplified Digital Medical Device concept, so we can explore the importance of the data, and the importance of semantic interoperability within the dataset.</p>

            <p className="section-p">Semantic interoperability is essential to building large datasets of the type which are necessary for AI development and training.</p>

            <p className="section-p">To give some context to this deep dive, let’s imagine that you want to find out the best mediation dosing parameters for patients with a particular disease, so that they enjoy the best ‘steady state’ of medications, with as few peaks or troughs as possible. With the steady state, the patient should be able to have a good quality of life and be independent. With patchy medications adherence or an inappropriate medications regime, they will suffer needlessly and need ongoing medical interventions at high expense.</p>

            <p className="section-p">You intend to develop a digital medical device that will send alerts when peaks or troughs happen to ensure the patient gets high quality remote care. You already have a clinical hypothesis from expert knowledge and literature reviews, such as theoretically safe parameters for broadly different types of patients by cohort. However, your Digital Medical Device needs to be calibrated to each individual patient, not just the recommended values.</p>

            <p className="section-p">This is where historical health data is used. To build this sort of Digital Medical Device, you would need to first look at a statistically valid sample of health data from pre-existing patients.</p>

            <p className="section-p font-semibold">Examples of data to be examined could include:</p>

            <ul className="list-disc pl-5 text-sm md:text-base text-justify text-gray-700 ml-8">
              <li>Type of medication prescribed.</li>
              <li>Body mass index, age, gender etc. and factors that impact medication dosing.</li>
              <li>How often they presented to a clinical setting with a complication of their condition (especially one directly related to over/underdosing of their medication).</li>
              <li>Complicating factors, such as co-morbidities, mental health or learning difficulties, (poor) socio-economic profile.</li>
              <li>All other relevant data to help calibrate your AI.</li>
            </ul>

            <p className="section-p font-semibold">Why Semantic Interoperability matters so much</p>

            <p className="section-p">Now we hit the semantic interoperability issue. To get the best quality dataset for your AI, you need:</p>

            <ul className="list-decimal pl-5 text-sm md:text-base text-justify text-gray-700 ml-8">
              <li>As much data on relevant patients as possible.</li>
              <li>As much detail on those patients as possible.</li>
            </ul>

            <p className="section-p">In short, you need high quality medical records.</p>

            <p className="section-p">In our example, let's assume that we want to try and construct a large dataset and we are offered good datasets from Ireland, France and Spain. The health records seem qualitatively good, as they hold the necessary information per patient.</p>

            <p className="section-p">However, you now run into the specific semantic interoperability challenges. For your dataset to be large enough to be valid for AI prototyping, you need it to be standardised down to the level of every single clinical term and value of relevance. Unfortunately, your medical records:</p>

            <ul className="list-disc pl-5 text-sm md:text-base text-justify text-gray-700 ml-8">
              <li>Are compiled with different written languages.</li>
              <li>The medical coding is of varying quality.</li>
              <li>They have been assembled across a 30-year period, with changes in how doctors and nurses referred to specific clinical concepts and values.</li>
              <li>Have a mixture of abbreviations or truncated values which are specific to individual hospitals and hospital applications, such as laboratory values from specific machines used locally.</li>
            </ul>

            <figure className="my-6 text-center">
              <img src="/assets/blog/semantic2a.jpg" alt="semantic" className="mx-auto" />
              <figcaption className="mt-2 text-sm text-gray-600">An illustration of how difficult it is to align different medical data into one robust dataset.</figcaption>
            </figure>

            <p className="section-p font-semibold">Achieving Semantic Interoperability</p>

            <p className="section-p">To make the dataset semantically interoperable, you will be required to carry out many, if not all, of the following steps:</p>

            <ul className="section-p list-decimal list-inside ml-4">
              <li>Establish which language will be used – English, French or Spanish – to represent all the data.</li>
              <li>Establish which clinical terminology will be used (SNOMED, ICD, LOINC etc.)</li>
              <li>Translate all the data to one language</li>
              <li>Encode all data into one clinical terminology.</li>
              <li>Investigate the local terms and abbreviations and map to contemporary clinical terms.</li>
              <li>Ensure that all the clinical terms are consistent over the 30-year period, by mapping older concepts and codes to contemporary terms.</li>
              <li>Apply the Observational Medical Outcomes Partnership (OMOP) Common Data Model (CDM) which is also very commonly used to standardise health data from different sources.</li>
            </ul>

            <p className="section-p">As can be imagined, this work can be incredibly laborious. While some Machine Learning tools are available to convert medical data to coded concepts, other elements require a large degree of manual curation and examination. For this reason, curating medical data sets in usable form for researches is an industry all of itself, requiring people with many different skills.</p>

            <p className="section-p">Over time, thanks to a convergence in the use of clinical terms, more automation and more agreement on how to apply data models, these costs should go down, and cleaner, progressively more interoperable health datasets should increase. But this is, of course, a major undertaking.</p>



          </div>
        </PostWrapper>
      </section>
    </>
  );
}
