"use client"
import { PageTitle, Paragraph } from "@/components/ui/custom-texts";
import Image from "next/image";
import { PageFC } from "@/components/landing/page-component";
import Link from "next/link";
import drugReceptors from "@assets/illustrations/drug-receptors.png"
import drugUptake from "@assets/illustrations/drug-uptake.png"
import drugBreakdown from "@assets/illustrations/drug-breakdown.png"

export default function PharmacogenomicsPage() {

  const citationsStyle = 'flex flex-col gap-y-2 text-sm text-justify text-slate-600';
  
  return (
    <>
      <PageFC className="items-center">
        <div className="flex flex-col max-w-6xl gap-y-4">
          
          <div className="flex flex-col">
            <PageTitle>What is Pharmacogenomics?</PageTitle>
            <div className="flex flex-col gap-y-2">
              <Paragraph>
                Pharmacogenomics is a field of medicine that investigates how a person&#39;s genetic makeup 
                may affect how their body processes certain medications[1]. In some cases, your DNA can 
                affect whether you have a bad reaction to a drug or whether a drug helps you or has no 
                effect. Pharmacogenomics can improve your health by helping you know ahead of time whether 
                a drug is likely to benefit you and be safe for you to take[2].
              </Paragraph>
              <Paragraph>
                The United States Center for Disease Control (CDC) has a very useful primer article on the 
                subject, including some excellent graphics for those new to the subject. As they describe, 
                drugs interact with your body in many ways, depending both on how you take the drug and where 
                the drug acts in your body. After you take a drug, your body needs to break it down and get 
                it to the intended area. Your DNA can affect multiple steps in this process to influence how you 
                respond to the drug. Let&#39;s take a look at some of their examples below. A direct link to their 
                page is given in citations at the base of this page.
              </Paragraph>
            </div>
          </div>

          <div className="flex flex-col">
            <PageTitle>Drug Receptors</PageTitle>
            <div className="flex flex-col gap-y-2 md:gap-y-4 lg:flex-row lg:gap-x-4">
              <div className="w-full lg:w-1/3">
                <Paragraph>
                  For example, some drugs need to attach to proteins on the surface of cells, called receptors, 
                  in order to work properly. Your DNA determines what type of receptors you have, and how many, 
                  which can affect your response to the drug. You might need a higher or lower amount of the drug 
                  than most people, or you might need a different drug.
                </Paragraph>
                <div className="hidden lg:block text-xs md:text-sm text-justify text-gray-700">
                  (Image courtesy of CDC, citation below)
                </div>
              </div>
              <Image
                src={drugReceptors}
                alt="Drug Receptors Illustration"
                className="w-full lg:w-2/3"
              />
              <div className="lg:hidden text-xs md:text-sm text-justify text-gray-700">
                (Image courtesy of CDC, citation below)
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <PageTitle>Drug Uptake</PageTitle>
            <div className="flex flex-col gap-y-2 md:gap-y-4 lg:flex-row lg:gap-x-4">
              <div className="w-full lg:w-1/3">
                <Paragraph>
                  Some drugs need to be actively taken into the tissues and cells in which they act. 
                  Your DNA can affect uptake of certain drugs. Decreased uptake can mean that the drug 
                  does not work as well and can cause it to build up in other parts of your body, which 
                  can cause problems. Your DNA can also affect how quickly some drugs are removed from 
                  the cells in which they act. If drugs are removed from the cells too quickly, they
                  might not have time to act.
                </Paragraph>
                <Paragraph className="hidden lg:block text-xs md:text-sm text-justify text-gray-700">
                  (Image courtesy of CDC, citation below)
                </Paragraph>
              </div>
              <Image
                src={drugUptake}
                alt="Drug Uptake Illustration"
                className="w-full lg:w-2/3"
              />
              <Paragraph className="lg:hidden text-xs md:text-sm text-justify text-gray-700">
                (Image courtesy of CDC, citation below)
              </Paragraph>
            </div>
          </div>

          <div className="flex flex-col">
            <PageTitle>Drug Breakdown</PageTitle>
            <div className="flex flex-col gap-y-2 md:gap-y-4 lg:flex-row lg:gap-x-4">
              <div className="w-full lg:w-1/3">
                <Paragraph>
                  Your DNA can affect how quickly your body breaks down a drug. If you break the drug 
                  down more quickly than most people, your body gets rid of the drug faster and you might 
                  need more of the drug or a different drug. If your body breaks the drug down more slowly, 
                  you might need less of the drug.
                </Paragraph>
                <Paragraph className="hidden lg:block text-xs md:text-sm text-justify text-gray-700">
                  (Image courtesy of CDC, citation below)
                </Paragraph>
              </div>
              <Image
                src={drugBreakdown}
                alt="Drug Breakdown Illustration"
                className="w-full lg:w-2/3"
              />
              <Paragraph className="lg:hidden text-xs md:text-sm text-justify text-gray-700">
                (Image courtesy of CDC, citation below)
              </Paragraph>
            </div>
          </div>

          <div className="flex flex-col">
            <PageTitle>Positive Impact of  Pharmacogenomics?</PageTitle>
            <Paragraph>
              A recent multi-stakeholder workshop on pharmacogenomics hosted by the European Medicines 
              Agencyhe first session highlighted the importance of pharmacogenomics for public health[3]. 
              Adverse drug reactions (ADRs) are an important cause of hospitalisations and deaths worldwide 
              and contribute to higher healthcare costs. Furthermore, the risk of ADRs can increase with 
              polypharmacy, which is associated with the aging global population. Pre-emptive pharmacogenomic 
              testing (genotyping performed before medicine prescribing) can identify actionable genetic 
              variants, prevent undesired ADRs, and have an impact on healthcare-associated costs. The EU-funded 
              PREPARE study[4], an open-label trial, implemented a 12-gene panel that showed a ~30% reduction in 
              risk of ADRs in both actionable and non-actionable genes.
            </Paragraph>
          </div>

          <div className="flex flex-col gap-y-4">
            <div className="text-sky-500 text-lg">Citations</div>

            <div className={citationsStyle}>
              <p>
                [1] Pharmacogenomics, Cleveland Clinic, <Link href="https://my.clevelandclinic.org/health/articles/pharmacogenomics" passHref legacyBehavior>
                  <a target="_blank" className="text-sky-600 hover:underline" rel="noopener noreferrer">https://my.clevelandclinic.org/health/articles/pharmacogenomics</a>
                </Link>, accessed 01 April 2025
              </p>

              <p>
                [2] Center for Disease Control, Genomics and Your Health, Pharmacogenomics, 
                <Link href="https://www.cdc.gov/genomics-and-health/pharmacogenomics/index.html" passHref legacyBehavior>
                  <a target="_blank" className="text-sky-600 hover:underline" rel="noopener noreferrer"> https://www.cdc.gov/genomics-and-health/pharmacogenomics/index.html</a>
                </Link>, accessed 01 April 2025                    
              </p>

              <p>
                [3] Multi-stakeholder workshop on Pharmacogenomics 24 September 2024 Hybrid meeting / EMA, Amsterdam, 
                available at <Link href="https://www.ema.europa.eu/en/documents/report/report-joint-ec-hma-ema-multi-stakeholder-workshop-pharmacogenomics-24-september-2024_en.pdf" passHref legacyBehavior>
                  <a target="_blank" className="text-sky-600 hover:underline" rel="noopener noreferrer"> https://www.ema.europa.eu/en/documents/report/report-joint-ec-hma-ema-multi-stakeholder-workshop-pharmacogenomics-24-september-2024_en.pdf</a>
                </Link>
              </p>

              <p>
                [4] Swen et al, A 12-gene pharmacogenetic panel to prevent adverse drug reactions: an open-label, 
                multicentre, controlled, cluster-randomised crossover implementation study, The Lancet, Volume 401, 
                Issue 10374, 2023, <Link href="https://www.sciencedirect.com/science/article/pii/S0140673622018414?via%3Dihub" passHref legacyBehavior>
                  <a target="_blank" className="text-sky-600 hover:underline" rel="noopener noreferrer"> https://www.sciencedirect.com/science/article/pii/S0140673622018414?via%3Dihub</a>
                </Link>
              </p>

            </div>
          </div>


        </div>




      </PageFC>

    </>
  );
}

