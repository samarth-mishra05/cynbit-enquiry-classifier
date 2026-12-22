# Project enquiry desk

**Samarth Mishra** | B.Tech CSE | Parul University  
AI/ML Engineer Intern assessment for Cynbit Technologies  
[GitHub](https://github.com/samarth-mishra05) | [Samarth.mishra2110@gmail.com](mailto:Samarth.mishra2110@gmail.com)

## Run locally

Extract the ZIP and open index.html in a browser. The HTML file includes its own copy of the model. The page runs offline and sends nothing. No installation or API key is needed.

## A one-minute walkthrough

1. Read the invoice example. The highlighted evidence is the list of words beside AI automation. The question about approval helps scope the work.
2. Select Mixed. The client wants two things, so the desk leaves the choice to a reviewer.
3. Paste "We teach an AWS cloud course. Are you hiring?" and click Check fit. The cloud suggestion is wrong. The model recognises the topic but misses the purpose of the message.

## Reproduce the checks

With Node.js installed, run `node check.js` from this folder. It prints mismatches and the total (18/21). Labels follow the order in model.js, starting at 0 for automation, then software, cloud and SEO. -1 means manual review.

The four vocabulary lists and 21 test enquiries are fictional. For browser experiments edit the lists embedded in index.html. Keep model.js in sync for Node tests. Keep a separate fresh test set if you tune the model.

Read Opportunity.pdf for the business case and Technical.pdf for the scoring method, errors and pilot plan.
