/* eslint-disable react/no-unescaped-entities */
import React from 'react';

import { Stack } from '@mui/material';

import { Logo, WrapperContainer } from '@components/UI';

function TermsofConditions() {
  return (
    <WrapperContainer maxWidth='lg'>
      <Stack sx={{ p: 3 }}>
        <Logo />
        <h1 id='guide-lines-users'>Guidelines for Users</h1>
        <p>
          Welcome to Frulow! We strive to create a positive and professional environment for all
          users. Please read and adhere to the following guidelines to ensure a pleasant experience
          for everyone:
        </p>
        <ol>
          <li>
            <strong>Respect and Professionalism:</strong> Treat all users with respect and
            professionalism. Do not engage in any form of harassment, discrimination, or offensive
            behavior.
          </li>
          <li>
            <strong>Content Integrity:</strong> Provide accurate and honest information when posting
            projects and bids. Do not misrepresent your skills, qualifications, or any project
            details.
          </li>
          <li>
            <strong>Intellectual Property:</strong> Respect intellectual property rights. Only post
            content and materials that you have the right to use or share. Do not infringe on the
            copyrights or trademarks of others.
          </li>
          <li>
            <strong>Communication:</strong> Maintain clear and courteous communication with other
            users. Respond promptly to messages and inquiries related to projects and bids.
          </li>
          <li>
            <strong>Privacy and Data:</strong> Protect your privacy and the privacy of others. Do
            not share sensitive personal information through public channels. Be cautious when
            sharing contact details.
          </li>
          <li>
            <strong>Prohibited Content:</strong> Do not post or promote content that is illegal,
            offensive, obscene, defamatory, or harmful to others.
          </li>
        </ol>

        <h2 id='bidding-guidelines'>Bidding Guidelines</h2>
        <p>
          When submitting bids on projects, ensure that your proposals are relevant, clear, and
          professional. Avoid spamming or sending unsolicited messages to project owners. Respect
          the project owner's requirements and provide realistic timelines and cost estimates for
          your services.
        </p>

        <h2 id='project-posting-guidelines'>Project Posting Guidelines</h2>
        <p>
          When posting projects, be specific about the project requirements, scope, and any
          expectations you have from freelancers. Avoid posting duplicate or misleading projects.
          Respond to bids and messages from interested freelancers in a timely manner to foster a
          productive collaboration.
        </p>

        <h2 id='inappropriate-lang'>Inappropriate Language and Content</h2>
        <p>
          Refrain from using offensive, abusive, or inappropriate language when communicating with
          other users. Do not post or share any content that is defamatory, harmful, or violates the
          rights of others. Maintain a professional and respectful tone in all interactions.
        </p>

        <h2 id='illegal-activities'>Illegal Activities</h2>
        <p>
          Do not engage in any activities that are illegal or in violation of applicable laws and
          regulations. This includes, but is not limited to, fraudulent practices, hacking,
          copyright infringement, and any other unlawful activities.
        </p>

        <p>
          Failure to comply with these guidelines may result in the suspension or termination of
          your account.
        </p>
        <p>
          We encourage all users to create a positive and respectful community on Frulow. By working
          together and following these guidelines, we can foster a collaborative and successful
          environment for freelancers and project owners alike.
        </p>
        <p>
          If you have any questions or concerns about these guidelines or any other aspect of our
          platform, please don't hesitate to contact our support team.
        </p>
      </Stack>
    </WrapperContainer>
  );
}

export default TermsofConditions;
