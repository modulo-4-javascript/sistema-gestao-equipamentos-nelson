import styled from 'styled-components'

export const Container = styled.main`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 1440px;
`

export const HeaderCard = styled.section`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 24px;
  border: 1px solid #dde6ee;
  border-radius: 12px;
  background: #ffffff;
`

export const HeaderInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const BackButton = styled.button`
  width: fit-content;
  border: none;
  background: transparent;
  color: #4b5563;
  cursor: pointer;
  font-weight: 600;

  &:hover {
    color: #002a64;
  }
`

export const Title = styled.h1`
  margin: 0;
  color: #13085c;
  font-size: 32px;
`

export const Subtitle = styled.p`
  margin: 0;
  color: #6b7280;
`

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 420px;
  gap: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`

export const Card = styled.section`
  padding: 24px;
  border: 1px solid #dde6ee;
  border-radius: 12px;
  background: #ffffff;
`

export const CardTitle = styled.h2`
  margin: 0 0 16px;
  color: #13085c;
  font-size: 20px;
`

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
`

export const InfoItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const InfoLabel = styled.span`
  color: #6b7280;
  font-size: 13px;
  font-weight: 600;
`

export const InfoValue = styled.span`
  color: #111827;
  font-weight: 600;
`

export const StarterBox = styled.div`
  padding: 24px;
  border: 1px dashed #b8c5d6;
  border-radius: 12px;
  background: #ffffff;
  color: #4b5563;
`