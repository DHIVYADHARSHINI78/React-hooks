// src/pages/PatientDetails.js
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styled from 'styled-components';

const DetailContainer = styled.div`
  padding: 40px;
  background: white;
  border-radius: ${(props) => props.theme.borderRadius};
  box-shadow: ${(props) => props.theme.boxShadow};
  max-width: 600px;
  margin: 50px auto;
  animation: fadeIn 0.5s ease-in;
  
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const DetailHeader = styled.h2`
  color: ${(props) => props.theme.colors.primary};
  border-bottom: 2px solid ${(props) => props.theme.colors.primary};
  padding-bottom: 10px;
`;

const InfoCard = styled.div`
  background: ${(props) => props.theme.colors.highlight};
  padding: 15px;
  border-radius: ${(props) => props.theme.borderRadius};
  margin-bottom: 15px;
`;

const PatientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  console.log("Patient ID from URL:", id); // Debug log

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
        setPatient(response.data);
      } catch (error) {
        console.error("Error fetching patient:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id && !isNaN(id)) {
      fetchPatient();
    }
  }, [id]);

  if (loading) {
    return (
      <DetailContainer>
        <DetailHeader>Loading Patient Details...</DetailHeader>
        <div className="spinner-border text-primary" role="status"></div>
      </DetailContainer>
    );
  }

  if (!patient) {
    return (
      <DetailContainer>
        <DetailHeader>Patient Not Found</DetailHeader>
        <p>No patient found with ID: {id}</p>
        <p className="text-muted">Make sure you clicked "View Full Profile" from Dashboard</p>
        <button className="btn btn-secondary mt-3" onClick={() => navigate('/')}>
          Back to Dashboard
        </button>
      </DetailContainer>
    );
  }

  return (
    <DetailContainer>
      <DetailHeader>Patient Details (Route Demo)</DetailHeader>
      
      <InfoCard>
        <strong>Hook Demo:</strong> 
        <ul>
          <li><strong>useParams:</strong> Captured ID from URL ({id})</li>
          <li><strong>useNavigate:</strong> Use 'Back' button to return</li>
          <li><strong>useEffect:</strong> Fetch data when ID changes</li>
        </ul>
      </InfoCard>

      {patient && (
        <div>
          <h4>{patient.name}</h4>
          <p><strong>Email:</strong> {patient.email}</p>
          <p><strong>Hospital:</strong> {patient.company.name}</p>
          <p><strong>Phone:</strong> {patient.phone}</p>
          <p><strong>Address:</strong> {patient.address?.street}, {patient.address?.city}</p>
          <p><strong>Zip Code:</strong> {patient.address?.zipcode}</p>
        </div>
      )}

      <button 
        className="btn btn-secondary mt-3" 
        onClick={() => navigate('/')}
      >
        Back to Dashboard
      </button>
    </DetailContainer>
  );
};

export default PatientDetails;